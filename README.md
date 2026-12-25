# TAM Trading Competition

Application portal and games for the Traders at Michigan (TAM) Trading Competition.

## Run it locally

You need Node 22.13 or newer.

```sh
npx bun@1.5.0 install
npm run dev
```

Open http://localhost:3000. No other setup is needed: use **Test sign-in** on
`/apply` to sign in as any email. It exists only under `npm run dev`.

- **Start over:** stop the server, delete the `data/` folder and start it again. This
  erases all local applications. To test another applicant, sign out and use a different email.
- **Use real Google sign-in:** copy `.env.example` to `.env.local`, fill it in and
  restart the server.

## Making changes

`main` should always work. Start a short-lived branch named after the change
(`portal/rsvp`, `games/market-making`) and open a pull request into `main`.

Before pushing, run `npm run lint` and `npm run build`.
