const { User } = require('../models');
const bcrypt = require('bcryptjs');

module.exports = class AuthController {
    // RESGISTER
    static registerForm(req, res) {
        res.render("register", { errors: [] });
    }

    static async registerPost(req, res) {
        try {
            let { username, email, password } = req.body
            let role = 'student'

            if (!email) throw new Error("Email tidak boleh kosong!");
            if (!password) throw new Error("Password tidak boleh kosong!");
            if (password.length < 8) throw new Error("Password minimal 8 karakter!");

            const userExist = await User.findOne({ where: { email } })
            if (userExist) throw new Error("Email sudah digunakan!")

            await User.create({ username, email, password, role })
            res.redirect("/login")

        } catch (error) {
            let messages =
                error.name === "SequelizeValidationError"
                    ? error.errors.map((e) => e.message)
                    : [error.message];
            res.render("register", { errors: messages });
        }
    }

    // LOGIN
    static loginForm(req, res) {
        res.render("login", { errors: [] });
    }

    static async loginPost(req, res) {
        try {
            const { email, password } = req.body
            if (!email) throw new Error("Email tidak boleh kosong!");
            if (!password) throw new Error("Password tidak boleh kosong!");

            const user = await User.findOne({
                where: { email: (email || "").trim() },
            });
            if (!user) throw new Error("Email tidak ditemukan!")

            const isPasswordValid = bcrypt.compareSync(password, user.password)
            if (!isPasswordValid) throw new Error("Password salah!")

            req.session.userId = user.id
            req.session.role = user.role

            if (user.role === "student") return res.redirect(`/student/${user.id}`);
            return res.redirect(`/teacher/${user.id}`);

        } catch (error) {
            const messages =
                error.name === "SequelizeValidationError"
                    ? error.errors.map((e) => e.message)
                    : [error.message];
            res.render("login", { errors: messages });
        }
    }

    // LOG OUT
    static logout(req, res) {
        req.session.destroy((err) => {
            if (err) {
                console.log(" Logout error:", err);
                return res.send("Gagal logout");
            }
            res.redirect("/login");
        });
    }
}