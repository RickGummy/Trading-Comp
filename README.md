# TAM Trading Competition

Application portal and games for the Traders at Michigan (TAM) Trading Competition.

## Run it locally

You need Node 22.13 or newer.

```sh
npx bun@1.5.0 install
npm run dev
```

Open http://localhost:3000. No other setup is needed: use **Test sign-in** on
`/apply` to sign in as any `.edu` email. It exists only under `npm run dev`.

- **Start over:** stop the server, delete the `data/` folder and start it again. This
  erases all local applications.
- **Database:** locally, Postgres runs inside the app and saves to `data/pglite`, so there
  is nothing to install. Online, set `DATABASE_URL`. To change the tables, edit
  `src/lib/db/schema.ts`, run `npm run db:generate`, and commit the new file in `drizzle/`. To test another applicant, sign out and use a different email.
- **Use real Google sign-in:** copy `.env.example` to `.env.local`, fill it in and
  restart the server.

## Where things go

- `src/app/<page>/`: each page and everything only it uses. `(home)` is the homepage;
  the parentheses keep the folder name out of the URL.
- `src/components/`: anything used by more than one page, such as the top bar.
- `src/content/site.ts`: the site's text, dates and sponsors.
- `src/content/application.ts`: the application's questions, in order.
- `src/lib/`: the database and other helpers.

## Making changes

`main` should always work. Start a short-lived branch named after the change
(`portal/rsvp`, `games/market-making`) and open a pull request into `main`.

Before pushing, run `npm run lint` and `npm run build`.
