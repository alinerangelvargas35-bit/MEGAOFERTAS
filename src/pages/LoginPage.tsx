import { useState } from "react";
import { Header } from "@/components/Header";
import { Eye, EyeOff, User, Mail, Lock } from "lucide-react";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const LoginPage = ({ setOpenCart }: any) => {
    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    };

    // 🔑 LOGIN
    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await signInWithEmailAndPassword(
                auth,
                loginData.email,
                loginData.password
            );

            toast.success("Login realizado com sucesso!");
            navigate("/");
        } catch (error: any) {
            if (error.code === "auth/invalid-credential") {
                toast.error("E-mail ou senha inválidos.");
            } else {
                toast.error("Erro ao fazer login.");
            }
        } finally {
            setLoading(false);
        }
    };

    // 📝 CADASTRO
    const handleRegisterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (registerData.password !== registerData.confirmPassword) {
            toast.error("As senhas não coincidem.");
            return;
        }

        setLoading(true);

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                registerData.email,
                registerData.password
            );

            await setDoc(doc(db, "users", userCredential.user.uid), {
                uid: userCredential.user.uid,
                name: registerData.name,
                email: registerData.email,
                createdAt: new Date().toISOString(),
            });

            toast.success("Conta criada com sucesso!");
            setIsLogin(true);
        } catch (error: any) {
            if (error.code === "auth/email-already-in-use") {
                toast.warning("Esse e-mail já está cadastrado. Faça login.");
            } else {
                alert("Erro ao cadastrar.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Header setOpenCart={setOpenCart} />

            <main className="container py-10">
                <div className="max-w-md mx-auto bg-card rounded-2xl shadow-xl p-6 sm:p-8">
                    <div className="text-center mb-6">
                        <h1 className="font-display text-3xl text-foreground tracking-wider">
                            {isLogin ? "ENTRAR" : "CRIAR CONTA"}
                        </h1>
                    </div>

                    <div className="flex rounded-xl overflow-hidden border border-border mb-6">
                        <button
                            onClick={() => setIsLogin(true)}
                            className={`w-1/2 py-3 font-bold ${isLogin ? "bg-primary text-white" : ""
                                }`}
                        >
                            Login
                        </button>
                        <button
                            onClick={() => setIsLogin(false)}
                            className={`w-1/2 py-3 font-bold ${!isLogin ? "bg-primary text-white" : ""
                                }`}
                        >
                            Cadastro
                        </button>
                    </div>

                    {isLogin ? (
                        <form onSubmit={handleLoginSubmit} className="space-y-4">
                            <input
                                type="email"
                                name="email"
                                placeholder="Seu e-mail"
                                value={loginData.email}
                                onChange={handleLoginChange}
                                className="w-full p-3 rounded-xl border"
                            />

                            <input
                                type="password"
                                name="password"
                                placeholder="Sua senha"
                                value={loginData.password}
                                onChange={handleLoginChange}
                                className="w-full p-3 rounded-xl border"
                            />

                            <button
                                disabled={loading}
                                className="w-full py-3 bg-primary text-white rounded-xl font-bold"
                            >
                                {loading ? "Entrando..." : "ENTRAR"}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleRegisterSubmit} className="space-y-4">
                            <input
                                type="text"
                                name="name"
                                placeholder="Seu nome"
                                value={registerData.name}
                                onChange={handleRegisterChange}
                                className="w-full p-3 rounded-xl border"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Seu e-mail"
                                value={registerData.email}
                                onChange={handleRegisterChange}
                                className="w-full p-3 rounded-xl border"
                            />

                            <input
                                type="password"
                                name="password"
                                placeholder="Senha"
                                value={registerData.password}
                                onChange={handleRegisterChange}
                                className="w-full p-3 rounded-xl border"
                            />

                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirmar senha"
                                value={registerData.confirmPassword}
                                onChange={handleRegisterChange}
                                className="w-full p-3 rounded-xl border"
                            />

                            <button
                                disabled={loading}
                                className="w-full py-3 bg-primary text-white rounded-xl font-bold"
                            >
                                {loading ? "Criando..." : "CRIAR CONTA"}
                            </button>
                        </form>
                    )}
                </div>
            </main>
        </div>
    );
};

export default LoginPage;