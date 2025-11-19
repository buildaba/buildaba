# Upload Build ABA Logo to Supabase Storage

## Step 1: Enable Storage in Supabase

1. Go to your Supabase dashboard: https://supabase.com/dashboard
2. Select your "Build ABA" project
3. Click **Storage** in the left sidebar
4. Click **New bucket**
   - Name: `email-assets`
   - Public bucket: **YES** (check the box)
   - Click **Create bucket**

## Step 2: Upload Your Logo

1. Click on the `email-assets` bucket you just created
2. Click **Upload file**
3. Upload the file: `attached_assets/BABAL_1763577235439.png`
4. Rename it to: `build-aba-logo.png`
5. Click **Upload**

## Step 3: Verify the URL

The logo should now be accessible at:

```
https://zunkcnvoalnibzeiogiw.supabase.co/storage/v1/object/public/email-assets/build-aba-logo.png
```

Test this URL in your browser - you should see your Build ABA logo.

## Done!

Your emails will now include the Build ABA logo at the top of every message.
