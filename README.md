## Tarea TS 1.2 Claudio Posas

- Pasos para configurar nuestro entorno TS:
```bash
npm init -y
```
```bash
npm install typescript --save-dev
```
```bash
npm install @types/node --save-dev
```
```bash
npm install ts-node --save-dev
```
```bash
npm run build
```

- Crearemos un archivo tsconfig.json con la siguiente estructura:
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true
    }
}

- Para compilar los archivos en TS usaremos el comando ("ts-node src/index.ts") y modificaremos nuestro package.json para compilar el archivo del ejercicio en la seccion de scripts:
  Ejemplo:
            "scripts": {
            "build": "tsc",
            "dev": "ts-node src/index.ts",
            "start": "node dist/index.js"
            }

- Para ejecutar el script build
```bash
npm run build
```    

- Para ejecutar el script dev
```bash
npm run dev
```