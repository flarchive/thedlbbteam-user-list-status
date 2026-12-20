<?php

use Flarum\Api\Context;
use Flarum\Api\Resource\UserResource;
use Flarum\Api\Sort\SortColumn;
use Flarum\Extend;

return [
    (new Extend\Frontend('admin'))
        ->js(__DIR__.'/js/dist/admin.js'),

    new Extend\Locales(__DIR__.'/locale'),

    // Core already exposes sorts for username, joinedAt and lastSeenAt, and
    // already breaks ties on the primary key. These are the ones the admin
    // user list is missing.
    (new Extend\ApiResource(UserResource::class))
        ->sorts(fn () => [
            SortColumn::make('id'),

            // Ordering by email or confirmation state would leak those values
            // to anyone who can use the sort, so only admins may. The admin
            // user list is the only place that uses them.
            SortColumn::make('email')
                ->visible(fn (Context $context) => $context->getActor()->isAdmin()),

            SortColumn::make('isEmailConfirmed')
                ->visible(fn (Context $context) => $context->getActor()->isAdmin()),
        ]),
];
