import * as service from '../services/fornecedor.service.js';

export async function create(req,res){
  try{
    const r = await service.create(req.body);
    res.status(201).json(r);
  }catch(e){
    if (e.message === 'BAD_REQUEST') return res.status(400).json({error:'Dados incompletos'});
    if (e && e.code === 'SQLITE_CONSTRAINT') return res.status(400).json({error: e.message});
    return res.status(500).json({error:'Erro ao criar'});
  }
}

export async function list(req,res){
  const r = await service.list();
  res.json(r);
}

export async function get(req,res){
  try{
    const r = await service.find(req.params.id);
    res.json(r);
  }catch(e){
    if (e.message === 'NOT_FOUND') return res.status(404).json({error:'Fornecedor não encontrado'});
    return res.status(500).json({error:'Erro interno'});
  }
}

export async function update(req,res){
  try{
    await service.updateItem(req.params.id, req.body);
    res.status(204).send();
  }catch(e){
    if (e.message === 'NOT_FOUND') return res.status(404).json({error:'Fornecedor não encontrado'});
    if (e.message === 'BAD_REQUEST') return res.status(400).json({error:'Dados incompletos'});
    return res.status(500).json({error:'Erro ao atualizar'});
  }
}

export async function remove(req,res){
  try{
    await service.deleteItem(req.params.id);
    res.status(204).send();
  }catch(e){
    if (e.message === 'NOT_FOUND') return res.status(404).json({error:'Fornecedor não encontrado'});
    return res.status(500).json({error:'Erro ao deletar'});
  }
}