from fastapi import APIRouter, HTTPException, Depends
from app.models.customer import CustomerCreate, CustomerResponse
from app.services.customer_service import CustomerService
from app.repositories.customer_repository import CustomerRepository
from app.core.database import get_db

router = APIRouter(prefix="/api/v1/customers", tags=["Customers"])

def get_service(db=Depends(get_db)):
    return CustomerService(CustomerRepository(db))

@router.post("/", response_model=CustomerResponse)
async def create_customer(data: CustomerCreate, service=Depends(get_service)):
    return await service.create_customer(data)

@router.get("/", response_model=list[CustomerResponse])
async def get_all_customers(service=Depends(get_service)):
    return await service.get_all_customers()

@router.get("/{id}", response_model=CustomerResponse)
async def get_customer(id: str, service=Depends(get_service)):
    customer = await service.get_customer_by_id(id)
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    return customer

@router.delete("/{id}")
async def delete_customer(id: str, service=Depends(get_service)):
    deleted = await service.delete_customer(id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Customer not found")
    return {"message": "Customer deleted successfully"}