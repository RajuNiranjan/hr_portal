import {validateSchema}from '../middleware/validateSchema.middleware'
import {createEmployee,deleteEmployee,getEmployes,updateEmployee} from '../controllers/employe.controller'
import {EmployeSchema} from '../schema/employe.schema'
import {Router} from 'express'
import { authMiddleware } from '../middleware/auth.middleware'
import {roleMiddleware} from '../middleware/role.middleware'

export const employeRoute = Router()

employeRoute.use(authMiddleware)

employeRoute.get("/", getEmployes)
employeRoute.post("/", roleMiddleware(["Admin", "Editor"]), validateSchema(EmployeSchema), createEmployee);
employeRoute.put("/:id", roleMiddleware(["Admin", "Editor"]), validateSchema(EmployeSchema), updateEmployee);
employeRoute.delete("/:id", roleMiddleware(["Admin"]), deleteEmployee);



