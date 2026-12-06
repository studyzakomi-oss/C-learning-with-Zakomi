# Prompts for Claude Code

## 1) First setup (once)

```
I have the project c-revision-app (unzip c-revision-app.zip if needed). Read CLAUDE.md first.
1. Create a public GitHub repo studyzakomi-oss/c-revision-app (gh repo create) and push the project to the main branch.
2. Security (do it now, before I install the app): generate a new release keystore OUTSIDE the repo with keytool,
   store it as GitHub secrets KEYSTORE_BASE64 (base64 of the file), KEYSTORE_PASSWORD and KEY_ALIAS (gh secret set),
   then delete ci/release.keystore from the repo, make the "Sign APK" step use only the secrets,
   and update CLAUDE.md and README.md accordingly. Give me the keystore file and password to keep somewhere safe.
3. Watch the "Build APK" workflow (gh run watch). If it fails, read the logs, fix it, and push again until it succeeds.
4. Give me the direct link to C-Revision.apk in the latest release.
```

## 2) Add a new lesson (every time)

```
Here is a new lesson for my C revision app (attached). Follow CLAUDE.md exactly:
add it as the next chapter with the algorithm and C side by side, an Arabic explanation (fusha),
the exam traps, demos where there are loops or arrays, 4 QCM questions, a TODO phase and a mind-map branch.
Run node scripts/check.js, then commit and push to main. When the "Build APK" workflow succeeds,
give me the new release link.
```

## 3) Fix or change something

```
In my C revision app (see CLAUDE.md): <describe the change>. Run node scripts/check.js, push to main,
and confirm the new APK build succeeded.
```
