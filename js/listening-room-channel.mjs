export class MongoListeningRoomChannel {
  constructor({ roomCode, clientId, request, pollIntervalMs = 700, heartbeatIntervalMs = 5000 }) {
    this.roomCode = roomCode;
    this.clientId = clientId;
    this.request = request;
    this.pollIntervalMs = pollIntervalMs;
    this.heartbeatIntervalMs = heartbeatIntervalMs;
    this.handlers = [];
    this.presence = {};
    this.cursor = null;
    this.lastRoomStateId = null;
    this.active = false;
    this.presencePayload = null;
    this.pollTimer = null;
    this.heartbeatTimer = null;
    this.pollPromise = null;
    this.lifecycleId = 0;
    this.lastErrorMessage = '';
    this.lastStatus = null;
  }

  on(type, filter, callback) {
    this.handlers.push({ type, event: filter?.event, callback });
    return this;
  }

  subscribe(callback) {
    window.clearTimeout(this.pollTimer);
    this.pollTimer = null;
    this.active = true;
    void this.poll().then(() => {
      if (!this.active) return;
      callback('SUBSCRIBED');
      this.schedulePoll();
    }).catch(error => {
      if (!this.active) return;
      callback('CHANNEL_ERROR');
      this.reportError(error);
      this.active = false;
    });
    return this;
  }

  presenceState() {
    return this.presence;
  }

  async track(presence) {
    this.presencePayload = presence;
    try {
      await this.request(`/listen-rooms/${this.roomCode}/presence`, {
        method: 'POST',
        body: JSON.stringify({ client_id: this.clientId, presence }),
      });
      this.lastStatus = null;
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = window.setInterval(() => {
        if (this.presencePayload) void this.refreshPresence();
      }, this.heartbeatIntervalMs);
      await this.poll();
      return 'ok';
    } catch (error) {
      this.presencePayload = null;
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
      this.lastStatus = error?.status || null;
      return error?.message || 'Không thể cập nhật trạng thái phòng.';
    }
  }

  async untrack() {
    this.presencePayload = null;
    window.clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = null;
    return 'ok';
  }

  async send(message) {
    try {
      await this.request(`/listen-rooms/${this.roomCode}/events`, {
        method: 'POST',
        body: JSON.stringify({
          client_id: this.clientId,
          event: message.event,
          payload: message.payload,
        }),
      });
      return 'ok';
    } catch (error) {
      return error?.message || 'Không thể gửi dữ liệu đồng bộ phòng.';
    }
  }

  async unsubscribe() {
    this.active = false;
    this.lifecycleId += 1;
    window.clearTimeout(this.pollTimer);
    window.clearInterval(this.heartbeatTimer);
    this.pollTimer = null;
    this.heartbeatTimer = null;
    await this.untrack();
    return 'ok';
  }

  async poll() {
    if (this.pollPromise) return this.pollPromise;
    const lifecycleId = this.lifecycleId;
    this.pollPromise = (async () => {
      const query = new URLSearchParams({ client_id: this.clientId });
      if (this.cursor !== null) query.set('after', String(this.cursor));
      const data = await this.request(
        `/listen-rooms/${this.roomCode}/channel?${query.toString()}`,
        { method: 'GET' },
      );
      if (lifecycleId !== this.lifecycleId) return;
      this.updatePresence(data.presence || {});
      const latestTimestamp = getPlaybackTimestamp(data.roomState?.snapshot);
      const events = (data.events || []).filter(event => {
        if (!['playback-state', 'playback-change', 'room-state'].includes(event.event) ||
            latestTimestamp === null) return true;
        const eventTimestamp = getPlaybackTimestamp(event.payload?.snapshot);
        return eventTimestamp === null || eventTimestamp >= latestTimestamp;
      });
      for (const event of events) {
        this.emit('broadcast', event.event, { payload: event.payload });
      }
      if (events.some(event => event.id === data.roomState?.id)) {
        this.lastRoomStateId = data.roomState.id;
      }

      function getPlaybackTimestamp(snapshot) {
        if (Number.isFinite(snapshot?.serverTimestamp)) return snapshot.serverTimestamp;
        return Number.isFinite(snapshot?.timestamp) ? snapshot.timestamp : null;
      }
      if (data.roomState?.snapshot && data.roomState.id !== this.lastRoomStateId) {
        this.lastRoomStateId = data.roomState.id;
        this.emit('broadcast', 'room-state', { payload: { snapshot: data.roomState.snapshot } });
      }
      if (Number.isSafeInteger(data.cursor)) this.cursor = data.cursor;
    })();
    try {
      await this.pollPromise;
    } finally {
      this.pollPromise = null;
    }
  }

  schedulePoll() {
    if (!this.active) return;
    window.clearTimeout(this.pollTimer);
    this.pollTimer = window.setTimeout(async () => {
      try {
        await this.poll();
        this.lastErrorMessage = '';
        this.schedulePoll();
      } catch (error) {
        this.reportError(error);
        if ([401, 403, 404].includes(error?.status)) {
          this.active = false;
          window.clearInterval(this.heartbeatTimer);
          this.heartbeatTimer = null;
          return;
        }
        this.schedulePoll();
      }
    }, this.pollIntervalMs);
  }

  async refreshPresence() {
    try {
      await this.request(`/listen-rooms/${this.roomCode}/presence`, {
        method: 'POST',
        body: JSON.stringify({ client_id: this.clientId, presence: this.presencePayload }),
      });
    } catch (error) {
      this.reportError(error);
      if ([401, 403, 404].includes(error?.status)) {
        this.active = false;
        window.clearTimeout(this.pollTimer);
        window.clearInterval(this.heartbeatTimer);
      }
    }
  }

  updatePresence(nextPresence) {
    const previous = this.presence;
    const previousKeys = new Set(Object.keys(previous));
    const nextKeys = new Set(Object.keys(nextPresence));
    let changed = false;

    for (const [key, presences] of Object.entries(nextPresence)) {
      if (!previousKeys.has(key)) {
        changed = true;
        this.emit('presence', 'join', { key, newPresences: presences });
      } else if (JSON.stringify(previous[key]) !== JSON.stringify(presences)) {
        changed = true;
      }
    }
    for (const [key, presences] of Object.entries(previous)) {
      if (nextKeys.has(key)) continue;
      changed = true;
      this.emit('presence', 'leave', { key, leftPresences: presences });
    }
    this.presence = nextPresence;
    if (changed) this.emit('presence', 'sync', {});
  }

  emit(type, event, payload) {
    for (const handler of this.handlers) {
      if (handler.type === type && (!handler.event || handler.event === event)) {
        handler.callback(payload);
      }
    }
  }

  reportError(error) {
    const message = error?.message || 'Mất kết nối với phòng nghe chung.';
    if (message === this.lastErrorMessage) return;
    this.lastErrorMessage = message;
    this.emit('transport', 'error', { error });
    window.dispatchEvent(new CustomEvent('spotisix:room-transport-error', {
      detail: { message, status: error?.status },
    }));
  }
}
