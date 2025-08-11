import { Component, inject } from '@angular/core';
import { ColumnDef } from '@tanstack/angular-table';
import { Router } from 'express';
import { IconComponent } from '../../../components/icon';
import { TableComponent } from '../../../components/table';

@Component({
  selector: 'app-todo-list',
  imports: [TableComponent],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css',
})
export class TodoListComponent {
  private router = inject(Router);
  dataList = [];
  defaultColumns: ColumnDef<any>[] = [
    {
      accessorKey: 'id',
      cell: (info) => info.getValue(),
      footer: (info) => info.column.id,
    },
    {
      accessorFn: (row) => row.name,
      id: 'Full Name',
      cell: (info) => `<i>${info.getValue<string>()}</i>`,
      header: () => `<span>Full Name</span>`,
      footer: (info) => info.column.id,
    },

    {
      accessorFn: (row) => row.email,
      accessorKey: 'Email',
      header: () => `<span>Email</span>`,
      footer: (info) => info.column.id,
    },
    {
      accessorFn: (row) => row.message,
      accessorKey: 'Message',
      header: 'Message',
      footer: (info) => info.column.id,
    },
    {
      accessorFn: (row) => row.name,
      id: 'Full Name',
      cell: (info) => ({
        component: IconComponent, // Specify the component
        props: {
          icons: [
            {
              size: '18',
              iconName: 'heroPencil',
              onIconClick: this.handleEdit.bind(this, info.row.original),
            },
            {
              size: '18',
              iconName: 'heroTrash',
              onIconClick: this.handleDelete.bind(this, info.row.original),
            },
          ],
        },
      }),
      header: () => `<span>Full Name</span>`,
      footer: (info) => info.column.id,
    },
  ];

  handleEdit(row: any) {
    this.router.navigate(['/']);
  }
  handleDelete(row: any) {
    console.log('Edit', row);
  }
}
