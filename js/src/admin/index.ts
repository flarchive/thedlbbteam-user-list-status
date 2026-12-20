import app from 'flarum/admin/app';

import addUserListColumns from './addUserListColumns';
import addUserListSorting from './addUserListSorting';

app.initializers.add('dlbb-user-list-status', () => {
  addUserListColumns();
  addUserListSorting();
});
