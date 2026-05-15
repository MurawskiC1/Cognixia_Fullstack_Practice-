from bson import ObjectId
from app.models.customer import CustomerCreate

class CustomerRepository:
    def __init__(self, db):
        self.collection = db["customers"]

    async def create(self, data: CustomerCreate) -> dict:
        payload = data.model_dump()
        result = await self.collection.insert_one(payload)
        return {
            "id": str(result.inserted_id),
            "name": payload["name"],
            "email": payload["email"]
        }

    async def find_all(self) -> list:
        customers = await self.collection.find().to_list(100)
        for c in customers:
            c["id"] = str(c["_id"])
        return customers

    async def find_by_id(self, id: str) -> dict:
        customer = await self.collection.find_one({"_id": ObjectId(id)})
        if customer:
            customer["id"] = str(customer["_id"])
        return customer

    async def delete(self, id: str) -> bool:
        result = await self.collection.delete_one({"_id": ObjectId(id)})
        return result.deleted_count == 1
