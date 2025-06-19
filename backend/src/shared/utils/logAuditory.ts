// src/utils/logAuditory.ts
import { db } from '../../db';
import { auditory } from '../../db/schema/Auditory';
import type { Action } from '../enums/Action'; // Asegúrate de importar Action como TYPE, no enum

export async function logAuditory({
  table,
  field,
  previousValue,
  postValue,
  rowId,
  action,
  accountId,
}: {
  table: string;
  field: string;
  previousValue?: string | null;
  postValue?: string | null;
  rowId: number;
  action: Action; // ✅ Aquí estaba mal
  accountId: number;
}) {
  await db.insert(auditory).values({
    tableChanged: table,
    fieldChanged: field,
    previousValue,
    postValue,
    idRowModifiedOrCreated: rowId,
    dateHour: new Date(),
    action,
    accountId,
  });
}
