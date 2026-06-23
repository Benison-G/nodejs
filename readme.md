ipconfig /flushdns
Troubleshooting MongoDB ECONNREFUSED on Windows

If you see an `ECONNREFUSED` error when connecting to MongoDB from Node.js, DNS SRV resolution can be the cause. Updating your DNS to use Google's public DNS servers (8.8.8.8 / 8.8.4.4) often resolves the issue.

Method 1 — Change DNS via Windows Settings (Windows 11)

1. Press Windows + I to open Settings.
2. Go to **Network & Internet**.
3. Select your active connection (Wi‑Fi or Ethernet).
4. Find **DNS server assignment** and click **Edit**.
5. Change from **Automatic (DHCP)** to **Manual**.
6. Enable **IPv4** and enter:
	- Preferred DNS: `8.8.8.8`
	- Alternate DNS: `8.8.4.4`
7. Click **Save**.

Flush DNS and restart VS Code

Open Command Prompt as Administrator and run:

```powershell
ipconfig /flushdns
```

Then restart VS Code and run your Node.js script again, for example:

```bash
node database.js
```

Notes

- This fixes DNS resolution issues for MongoDB connection strings that use `mongodb+srv://`.
- If the error persists, check your firewall, verify the MongoDB connection string, and ensure the MongoDB server or Atlas cluster is reachable.

If you'd like, I can also: update the README further, add examples of connection strings, or run your script and capture errors.