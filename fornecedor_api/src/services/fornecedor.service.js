import * as repo from '../repositories/fornecedor.repository.js';

function validate(data) {
  if (!data || !data.cnpj || !data.nome || !data.email) throw new Error('BAD_REQUEST');
}

export async function create(data) {
  validate(data);
  return repo.createFornecedor(data);
}

export async function list() { return repo.getAll(); }

export async function find(id) {
  const item = await repo.getById(id);
  if (!item) throw new Error('NOT_FOUND');
  return item;
}

export async function updateItem(id, data) {
  await find(id);
  validate(data);
  await repo.update(id, data);
}

export async function deleteItem(id) {
  await find(id);
  await repo.remove(id);
}