import { type JSX, useState } from "react";
import { Select } from "../../components/Select";
import { useAuth } from "../../context/auth-context";
// import { API_NOTIF } from "../../api/notif-info";

interface LoginProps {

}

export function Login({ }: LoginProps): JSX.Element | null {
    const { login } = useAuth();
    const [users, setUsers] = useState<Array<{ id: string; label: string, email: string }>>([
        { id: "1", label: "Richard", email: "richard@example.com" },
        { id: "2", label: "Lucas", email: "lucas@example.com" },
        { id: "3", label: "Gustavo", email: "gustavo@example.com" },
    ]);

    // useEffect(() => {
    //     async function fetchData() {
    //         try {
    //             const resposta = await fetch(`${API_NOTIF}/users`);
    //             const data = await resposta.json();
    //             setUsers(data);
    //         } catch (erro) {
    //             console.error("Erro ao buscar users:", erro);
    //         }
    //     }
    //     fetchData();
    // }, []);

    const handleLogin = () => {
        if (!selectedOption) {
            alert("Selecione um usuário para continuar.");
            return;
        }

        const user = users.find((users) => users.id === selectedOption);

        if (!user) {
            alert("usuário inválido.");
            return;
        }

        login({
            id: Number(user.id),
            nome: user.label,
            email: user.email,
        });
    };


    const [selectedOption, setSelectedOption] = useState<string>("");

    return (
        <div className="flex flex-col items-center justify-center h-full">
            <div>
                <Select options={users.map(user => ({ id: user.id, label: user.label }))} onChange={setSelectedOption} selectedOption={selectedOption} />
                <button onClick={handleLogin} className="w-full bg-blue-500 text-white px-4 py-2 rounded">Login</button>
            </div>
        </div>
    )
}