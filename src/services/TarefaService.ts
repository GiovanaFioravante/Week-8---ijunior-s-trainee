import { prisma } from '../config/prismaClient'; 


//estrutura da tarefa 
export interface Tarefa {
  id: number; 
  title: string;
  completed: boolean;
}

class TarefaService {

  //cria uma nova tarefa com id aleatorio 
  async create(title: string) {
    const novaTarefa = await prisma.task.create({
      data: {
        title,
        //iniciada como pendente (o default no banco já faz isso)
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
    const tarefa = await this.getById(id);
    if (!tarefa) return null; //retorna null para o controller

    const tarefaAtualizada = await prisma.task.update({
      where: { id },
      data: dados
    });

    return tarefaAtualizada;
  }

  //remove a tarefa do array (Agora do banco de dados)
  async delete(id: number): Promise<boolean> {
    const tarefa = await this.getById(id);
    if (!tarefa) return false; //caso nao encontrada
    
    await prisma.task.delete({
      where: { id }
    });
    
    return true;
  }
}

export default new TarefaService();