# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

### Gerar APK para Android

```bash
# Opção 1: Usar o script automatizado
npm run build

# Opção 2: Comando direto do EAS
npm run build:android

npx expo prebuild --platform android

# Opção 3: Comando manual
eas build -p android --profile preview --local
```