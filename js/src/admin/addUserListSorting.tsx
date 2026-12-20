import app from 'flarum/admin/app';
import { extend, override } from 'flarum/common/extend';
import Icon from 'flarum/common/components/Icon';
import extractText from 'flarum/common/utils/extractText';
import UserListPage from 'flarum/admin/components/UserListPage';

const T = 'dlbb-user-list-status.admin.columns.';

/**
 * Column item name => API sort name.
 *
 * Groups and Actions have no single value to order by, so they stay unsortable.
 * Display name is derived from the username, so it sorts by username.
 */
const SORTS: Record<string, string> = {
  id: 'id',
  username: 'username',
  displayName: 'username',
  joinDate: 'joinedAt',
  lastSeenAt: 'lastSeenAt',
  emailAddress: 'email',
  emailConfirmed: 'isEmailConfirmed',
};

// Sort state lives outside the component so it survives the page re-initialising.
let sortField: string | null = null;
let sortDescending = false;

export default function addUserListSorting() {
  // Send the active sort along with the users request.
  //
  // `loadPage` has no sort hook, and it calls `app.store.find` synchronously,
  // so we wrap that one call for the duration of `loadPage` and then restore it.
  override(UserListPage.prototype, 'loadPage', function (this: any, original: any, ...args: any[]) {
    if (!sortField) return original(...args);

    const store = app.store;
    const find = store.find;

    store.find = function (type: string, params: any, ...rest: any[]) {
      store.find = find;

      if (type === 'users' && params && typeof params === 'object') {
        params = { ...params, sort: (sortDescending ? '-' : '') + sortField };
      }

      return find.call(store, type, params, ...rest);
    };

    try {
      return original(...args);
    } finally {
      store.find = find;
    }
  });

  // Turn the headers of sortable columns into sort buttons.
  extend(UserListPage.prototype, 'columns', function (this: any, columns) {
    const page = this;

    Object.entries(SORTS).forEach(([itemName, sort]) => {
      const column = columns.has(itemName) ? columns.get(itemName) : null;
      if (!column) return;

      const title = column.name;
      const active = sortField === sort;
      const icon = active ? (sortDescending ? 'fas fa-sort-down' : 'fas fa-sort-up') : 'fas fa-sort';

      columns.setContent(itemName, {
        ...column,
        name: (
          <button
            type="button"
            className={'Button Button--text UserListPage-sortBtn' + (active ? ' active' : '')}
            style={{ font: 'inherit', fontWeight: 'inherit', padding: 0, color: 'inherit', display: 'inline-flex', gap: '6px', alignItems: 'center' }}
            title={extractText(app.translator.trans(T + 'sort_by', { column: extractText(title) }))}
            onclick={() => {
              if (sortField === sort) {
                sortDescending = !sortDescending;
              } else {
                sortField = sort;
                sortDescending = false;
              }

              page.isLoadingPage = true;
              page.loadPage(0);
            }}
          >
            {title}
            <Icon name={icon} style={{ opacity: active ? 1 : 0.4 }} />
          </button>
        ),
      });
    });
  });
}
