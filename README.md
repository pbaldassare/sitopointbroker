# Point Broker

Il sito statico si trova in `public/`. Per l'anteprima locale apri
`public/index.html` oppure esegui `npx wrangler pages dev` dalla radice.

## Cloudflare Pages

Per attivare il deploy automatico, crea un progetto Pages con integrazione Git
e seleziona `pbaldassare/sitopointbroker` su GitHub.

| Impostazione | Valore |
| --- | --- |
| Nome progetto | `sitopointbroker` |
| Branch di produzione | `main` |
| Framework | None |
| Directory radice | Radice della repository |
| Comando di build | `exit 0` |
| Directory di output | `public` |

Prima del lancio sostituisci la pagina provvisoria e rimuovi il tag
`robots` con valore `noindex` per consentire l'indicizzazione.
