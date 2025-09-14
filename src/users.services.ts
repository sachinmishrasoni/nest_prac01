import { Injectable } from "@nestjs/common";

@Injectable()
export class UserServices {

    getUsers() {
        return 'This is a list of users';
    }

    createUser() {
        return 'This will create a new user';
    }

    updateUser() {
        return 'This will update a user';
    }   

    deleteUser() {
        return 'This will delete a user';
    }
}