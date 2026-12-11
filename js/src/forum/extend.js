import Extend from 'flarum/common/extenders';
import FlarumModel from 'flarum/common/Model';
import { Entry, ShelfList } from './models';

export default [
  new Extend.Store() //
    .add('shelf-entries', Entry)
    .add('shelf-lists', ShelfList),

  new Extend.Model(Entry)
    .attribute('rating')
    .attribute('status')
    .attribute('owned')
    .attribute('doneOn')
    .attribute('ratedAt', FlarumModel.transformDate)
    .attribute('updatedAt', FlarumModel.transformDate)
    .hasOne('user')
    .hasOne('media'),

  new Extend.Model(ShelfList)
    .attribute('name')
    .attribute('description')
    .attribute('itemCount')
    .attribute('preview')
    .attribute('createdAt', FlarumModel.transformDate)
    .attribute('updatedAt', FlarumModel.transformDate)
    .hasOne('user')
    .hasMany('media'),

  // Pages load on first visit, not with every forum page.
  new Extend.Routes()
    .add('shelf.top', '/shelf', () => import('./components/TopRatedPage'))
    .add('shelf.list', '/shelf/lists/:id', () => import('./components/ListPage'))
    .add('user.shelf', '/u/:username/shelf', () => import('./components/ShelfPage')),
];
