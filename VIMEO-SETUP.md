# One2Click — Vimeo API setup

## 1. Use the correct Vimeo credential

The server integration expects a **Vimeo Personal Access Token**, not the API app's Client ID or Client Secret.

Create a token in your Vimeo developer settings. Give it the scopes required to read video metadata and file download links:
- `public`
- `private`
- `video_files`

Only request scopes you actually need. Keep the token private.

## 2. Local development

Create `.env.local` in the project root (the same folder as `package.json`) and add:

```env
VIMEO_ACCESS_TOKEN=YOUR_PERSONAL_ACCESS_TOKEN
```

Do not add quotes unless the token itself requires them. Do not use a `NEXT_PUBLIC_` prefix. Restart the development server after changing environment variables:

```bash
npm run dev
```

## 3. Vercel deployment

Open the One2Click project in Vercel:
1. Settings → Environment Variables
2. Add `VIMEO_ACCESS_TOKEN`
3. Paste the personal access token as its value
4. Select Production, Preview, and Development as needed
5. Save, then redeploy the project

Never commit `.env.local` or the real token to GitHub. The existing `.gitignore` already ignores `.env*`.

## 4. What the integration supports

- Direct HTTPS video file links continue to work as before.
- Vimeo video pages such as `https://vimeo.com/123456789` and `https://player.vimeo.com/video/123456789` are recognized.
- The server asks Vimeo's official API for metadata and an authorized, temporary download link.
- Vimeo returns a downloadable file only when the authenticated account/token and video permissions allow it. The video owner may have disabled downloads, and a token cannot grant permission the account does not have.
- No DRM, paywall, login, or access-control bypass is implemented.

## 5. Test

Start with a Vimeo video that belongs to your account and has downloads enabled. Paste its Vimeo page URL into One2Click. If Vimeo reports that no download is available, check the video's download setting and the token scopes. Do not use private or third-party videos unless you have the owner's permission.
