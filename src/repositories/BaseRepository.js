import {prisma} from "@/lib/prisma";

export class BaseRepository{
  prisma;
  modelName;

  constructor(modelName) {
    this.prisma = prisma;
    this.modelName = modelName || '';
  }

    get model() {
    if (!this.modelName) {
      throw new Error(
        'Model name not set. Use constructor with modelName parameter.'
      );
    }
    const models = this.prisma
    return models[this.modelName];
  }

  get db() {
    return this.prisma;
  }

  async findById(id) {
    return this.model.findUnique({ where: { id } });
  }

  async findAll(where = {}) {
    return this.model.findMany({ where });
  }

    async create(data) {
        try {
            return this.model.create({ data });
        } catch (error) {
            if (error.code === 'P2003') {
                throw new Error(
                        `Foreign key constraint failed: ${error.meta?.field_name || 'unknown field'}`
                );
            }
            throw error;
        }
    }

    async createMany(data) {
        try {
            return this.model.createMany({ data });
        } catch (error) {
            if (error.code === 'P2003') {
                throw new Error(
                        `Foreign key constraint failed: ${error.meta?.field_name || 'unknown field'}`
                );
            }
            throw error;
        }
    }

  async update(id, data) {
    return this.model.update({ where: { id }, data });
  }

    async delete(id) {
        return this.model.delete({ where: { id } });
    }

    async deleteMany() {
        return this.model.deleteMany();
    }

  async softDelete(id) {
    return this.model.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  async restore(id) {
    return this.model.update({
      where: { id },
      data: { deletedAt: null },
    });
  }

  async count(where = {}) {
    return this.model.count({ where });
  }

  async exists(where) {
    const count = await this.model.count({ where });
    return count > 0;
  }

    async findPaginated(options) {
        const hasPagination = typeof options.page === "number";
        const page = hasPagination ? options.page : 1;
        const limit = hasPagination ? options.limit || 20 : undefined;
        const skip = hasPagination ? (page - 1) * limit : undefined;

        let orderBy = options.orderBy;

        if (options.sort) {
            const direction = options.direction === 'desc' ? 'desc' : 'asc';
            orderBy = {
                [options.sort]: direction,
            };
        }

        const [data, total] = await Promise.all([
            this.model.findMany({
                where: options.where,
                orderBy: orderBy,
                ...(hasPagination && { skip, take: limit }),
                include: options.include,
            }),
            this.model.count({ where: options.where }),
        ]);

        return {
            data,
            pagination: hasPagination
                    ? {
                        page,
                        limit,
                        total,
                        totalPages: Math.ceil(total / limit),
                    }
                    : null,
        };
    }

  async transaction(fn) {
    if (!this.prisma.$transaction) {
      return fn(this.prisma);
    }
    return this.prisma.$transaction(fn);
  }

  formatDate(date) {
    if (typeof date === 'string') {
      return date;
    }
    return date.toISOString();
  }

  addSoftDeleteFilter(where= {}) {
    return {
      ...where,
      deletedAt: null,
    };
  }

  createSoftDelete() {
    return {
      deletedAt: new Date(),
    };
  }

  excludeDeleted(where = {}) {
    return { ...where, deletedAt: null };
  }
}

export { prisma };
