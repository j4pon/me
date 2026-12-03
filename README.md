# jhonra-portal

Portafolio y CV de Jhon Pedro Roque Apón, hecho con [Astro](https://astro.build).

## Editar el contenido

Todo el texto está en [`src/data/cv.ts`](src/data/cv.ts): perfil, servicios, experiencia, proyectos, habilidades y formación.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Publicar en GitHub Pages

1. El repo es `github.com/j4pon/me`; la web queda en https://j4pon.github.io/me/.
2. En el repo: **Settings → Pages → Source: GitHub Actions**.
3. Cada `git push` a `main` publica la web con `.github/workflows/deploy.yml`.

## Dominio propio (más adelante)

1. En `astro.config.mjs` cambia `site` a `https://jhonra.dev` y borra `base`.
2. Crea `public/CNAME` con el texto `jhonra.dev`.
3. En el DNS del dominio: 4 registros A a `185.199.108.153`, `.109.153`, `.110.153`, `.111.153` y un CNAME `www` → `j4pon.github.io`.
4. En **Settings → Pages** escribe el dominio y activa **Enforce HTTPS**.
