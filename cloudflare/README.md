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
