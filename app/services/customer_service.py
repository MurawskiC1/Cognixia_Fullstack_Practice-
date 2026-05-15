from app.repositories.customer_repository import CustomerRepository
from app.models.customer import CustomerCreate

class CustomerService:
    def __init__(self, repo: CustomerRepository):
        self.repo = repo

    async def create_customer(self, data: CustomerCreate):
        return await self.repo.create(data)

    async def get_all_customers(self):
        return await self.repo.find_all()

    async def get_customer_by_id(self, id: str):
        return await self.repo.find_by_id(id)

    async def delete_customer(self, id: str):
        return await self.repo.delete(id)