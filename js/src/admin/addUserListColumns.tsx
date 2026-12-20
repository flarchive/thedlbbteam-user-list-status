// `dayjs` is a global provided by Flarum core.
declare const dayjs: any;

import app from 'flarum/admin/app';
import { extend } from 'flarum/common/extend';
import Icon from 'flarum/common/components/Icon';
import extractText from 'flarum/common/utils/extractText';
import UserListPage from 'flarum/admin/components/UserListPage';
import type User from 'flarum/common/models/User';

const T = 'dlbb-user-list-status.admin.columns.';

export default function addUserListColumns() {
  extend(UserListPage.prototype, 'columns', function (columns) {
    // Core: joinDate = 80, groupBadges = 70, emailAddress = 70, emailBounced = 65.
    // 79 sits directly after Joined; 69 sits directly after Email.
    columns.add(
      'lastSeenAt',
      {
        name: app.translator.trans(T + 'last_seen'),
        content: (user: User) => {
          const lastSeen = user.lastSeenAt();

          if (!lastSeen) return <span className="UserList-lastSeen UserList-lastSeen--never">{app.translator.trans(T + 'never_seen')}</span>;

          return (
            <span className="UserList-lastSeen" title={dayjs(lastSeen).format('LLL')}>
              {app.translator.formatDateTime(dayjs(lastSeen), 'core.lib.datetime_formats.userListJoinDate')}
            </span>
          );
        },
      },
      79
    );

    columns.add(
      'emailConfirmed',
      {
        name: app.translator.trans(T + 'confirmed'),
        content: (user: User) => {
          const confirmed = !!user.isEmailConfirmed();
          const label = extractText(app.translator.trans(T + (confirmed ? 'confirmed_yes' : 'confirmed_no')));

          return (
            <span
              className={'UserList-emailConfirmed UserList-emailConfirmed--' + (confirmed ? 'yes' : 'no')}
              style={{ color: confirmed ? '#388e3c' : '#d32f2f' }}
              title={label}
              aria-label={label}
            >
              <Icon name={confirmed ? 'fas fa-check-circle' : 'fas fa-times-circle'} />
            </span>
          );
        },
      },
      69
    );
  });
}
