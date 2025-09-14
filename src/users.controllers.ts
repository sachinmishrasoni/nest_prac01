import { Controller, Delete, Get, Post, Put } from "@nestjs/common";
import { UserServices } from "./users.services";

@Controller('users')
export class UsersController {
    // public userServices: UserServices = new UserServices();
    constructor(private userServices: UserServices) { }
    @Get()
    getUsers() {
        return this.userServices.getUsers();
    }

    @Post()
    createUser() {
        return this.userServices.createUser();
    }

    @Put()
    updateUser() {
        return this.userServices.updateUser();
    }

    @Delete()
    deleteUser() {
        return this.userServices.deleteUser();
    }
}