import type {StructureResolver} from 'sanity/structure'
import {UsersIcon} from '@sanity/icons/Users'
import {CaseIcon} from '@sanity/icons/Case'
import {DocumentsIcon} from '@sanity/icons/Documents'

// Sidebar: pages, then faculty (also grouped by department), then departments.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.documentTypeListItem('page').title('Pages').icon(DocumentsIcon),
      S.divider(),
      S.documentTypeListItem('faculty').title('All faculty').icon(UsersIcon),
      S.listItem()
        .title('Faculty by department')
        .icon(CaseIcon)
        .child(
          S.documentTypeList('department')
            .title('Departments')
            .child((departmentId) =>
              S.documentList()
                .title('Faculty')
                .filter('_type == "faculty" && department._ref == $departmentId')
                .params({departmentId})
                .defaultOrdering([{field: 'sortOrder', direction: 'asc'}]),
            ),
        ),
      S.divider(),
      S.documentTypeListItem('department').title('Departments').icon(CaseIcon),
    ])
