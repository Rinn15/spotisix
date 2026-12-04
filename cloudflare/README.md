# SpotiSix MongoDB authentication API

The browser app is static on GitHub Pages, so MongoDB's Node.js Driver runs in a separate Node.js service. Cloudflare Workers are not used to connect to MongoDB directly.

## Deploy on Render

1. Rotate the Atlas database user's password because the previous connection string was exposed in chat.
2. In Render, create a Blueprint from this repository and use `render.yaml`.
3. In the service environment settings, enter:
   - `MONGODB_URI`: the rotated Atlas connection string (secret; never put it in this repository)
   - `ADMIN_PASSWORD`: a new password of at least 12 characters for the initial admin account
4. In Atlas Network Access, allow only the outbound IP ranges shown for the Render service.
5. Confirm the Render service URL matches the endpoint in `mongo-auth-config.js`, then redeploy the GitHub Pages site.

The API creates `admin@spotisix.app` as an administrator on startup if the account does not exist. New passwords use bcrypt hashes; existing PBKDF2 hashes remain valid and are upgraded to bcrypt after successful login. Session tokens are hashed and expire. `ADMIN_PASSWORD` is only used when creating the account; changing the variable does not reset an existing admin password.

Do not use the previously shared database or admin passwords. Rotate them before deployment.

## Public music uploads with R2

Uploads are disabled until both the Render API and Cloudflare Worker are configured. The application enforces these conservative limits:

- 50 MiB per file
- 500 MiB stored per account
- 5 uploads per account per day
- 5 GiB total for this application's music

There is no lifetime track-count cap; the daily and storage caps bound usage. The 5 GiB total assumes a dedicated, otherwise-empty R2 bucket. Existing files in a shared bucket are not included in the MongoDB usage counter. Check the current Cloudflare free allowance and billing settings before enabling uploads; free-tier limits and pricing can change, and request usage or other bucket contents could still incur charges.

1. Create a dedicated R2 bucket and bind it to the Worker as `R2_BUCKET`. Configure public read access through an R2 custom domain.
2. Set the Worker variables `AUTH_API_URL=https://cnpm-8fkp.onrender.com` and `ALLOWED_ORIGINS=https://rinn15.github.io`. Add a secret named `MUSIC_UPLOAD_SECRET`.
3. Set the same `MUSIC_UPLOAD_SECRET` in the Render service environment. Do not put this secret in source control or frontend config.
4. Deploy `cloudflare/upload-worker.js`. The Worker verifies the MongoDB session, checks quota before uploading, then records metadata in Render's MongoDB API.
5. In `cloudflare-upload-config.js`, set `enabled: true`, `uploadEndpoint` to the deployed Worker URL, and `publicUrl` to the R2 custom-domain base URL. These URLs are public; do not put credentials in this file.

The Render service's `MAX_MUSIC_FILE_BYTES`, `MAX_USER_MUSIC_BYTES`, `MAX_GLOBAL_MUSIC_BYTES`, and `MAX_DAILY_MUSIC_UPLOADS` settings define the authoritative limits. The Worker also enforces 50 MiB per file. Keep these values aligned if changing limits.
