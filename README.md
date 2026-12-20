# User List Status

Adds two columns to the Flarum 2.x admin **Users** page and makes the table sortable.

- **Last seen**, directly after *Joined*.
- **Confirmed**, directly after *Email*. Read-only: a check or a cross.
- Click a column header to sort ascending, click again for descending.
  Groups and Actions can't be sorted.

## Install

```sh
composer require dlbb/user-list-status
php flarum cache:clear
```

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

MIT. See [LICENSE](LICENSE).

## Notes

- Sorting by Email and Confirmed is limited to admins, because ordering by a hidden value would leak it. Anyone else gets a 400 error.
- Core provides the Username, Joined and Last seen sorts. This extension adds ID, Email and Confirmed.
- The sort hook wraps the admin page's `loadPage` method, since core offers no sort hook. A future core change to that method could stop sorting from working.
