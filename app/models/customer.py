from pydantic import BaseModel,EmailStr

class CustomerCreate(BaseModel):
    name:str
    email:EmailStr

class CustomerResponse(BaseModel):
    id:str
    name:str
    email:EmailStr