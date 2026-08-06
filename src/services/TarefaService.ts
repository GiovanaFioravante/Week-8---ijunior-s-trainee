import  { prisma } from '../config/prismaClient';
import { Prisma } from '../../generated/prisma/client.js';


export interface Tarefa {
  id: number;
  title: string;
  completed: boolean;
}

class TarefaService {
  //cria uma nova tarefa com id aleatorio (Gerenciado pelo Prisma)
  async create(title: string) {
    const novaTarefa = await prisma.task.create({
      data: {
        title,
        //iniciada como pendente
      }
    });

    return novaTarefa;
  }

  //listagem de tarefas com filtragem por status
  async getAll(completedFilter?: string) {
    let filtro = {};
    
    if (completedFilter !== undefined) {
      const isCompleted = completedFilter === 'true';
      filtro = { completed: isCompleted };
    }
    
    return await prisma.task.findMany({
      where: filtro
    });
  }

  //busca da tarefa por id
  async getById(id: number) {
    return await prisma.task.findUnique({
      where: { id }
    });
  }

  //atualiza os campos que foram enviados na requisição
  async update(id: number, dados: { title?: string; completed?: boolean }) {
    try {
      const tarefaAtualizada = await prisma.task.update({
        where: { id },
        data: dados
      });
      return tarefaAtualizada;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new Error('Tarefa não encontrada.');
      }
      throw error; 
    }
  }

  //remove a tarefa do array (Agora do banco de dados)
  async delete(id: number) {
    try {
      await prisma.task.delete({
        where: { id }
      });
      return true;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new Error('Tarefa não encontrada.');
      }
      throw error; 
    }
  }
}

export default new TarefaService();