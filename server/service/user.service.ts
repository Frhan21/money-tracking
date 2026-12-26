import { userRepository } from "../repository/user.repository";

export const userService = {
    async getAll() {
        return userRepository.getAll();
    },

    async findById(id: string) {
        return userRepository.findById(id);
    },
};
