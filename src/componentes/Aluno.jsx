import { useState, useEffect } from 'react';
import Alerta from './Alerta';



function Aluno() {
    const [listaObjeto, setListaObjeto] = useState([]);
    const [editar, setEditar] = useState(false);
    const [alerta, setAlerta] = useState({status: "", message: ""});
    const [objeto, setObjeto] = useState({
        "id": "", "nome": "", "data_nascimento":"", "email": "", "sexo":""
    });


    const novoAluno = () => {
        setEditar(false);
        setAlerta({status: "", message: ""});
        setObjeto({
            "id": 0,
            "nome": "",
           "data_nascimento": new Date().toISOString().slice(0, 10),
            "email": "",
            "sexo": ""
        });
    };

       const editarAluno = async id => {
        setEditar(true);
        setAlerta({ status: "", message: "" });
        await fetch(`${process.env.REACT_APP_ENDERECO_API}/alunos/${id}`)
            .then(response => response.json())
            .then(data => {setObjeto(data.aluno);console.log(data)})
            .catch(err => console.log(err));
    }
   
    /* const editarAluno = async (id) => {
        setEditar(true);
        setAlerta({status: "", message: ""});
        const r = await fetch(`${process.env.REACT_APP_ENDERECO_API}/alunos/${id}`);
        const data = await r.json();
        setObjeto(data);
        console.log(id);
    };*/

    const acaoCadastrar = async e => {
        e.preventDefault();
        const metodo = editar ? "PUT" : "POST";
        try {
            await fetch(`${process.env.REACT_APP_ENDERECO_API}/alunos`, {
                method: metodo,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(objeto),
            }).then(response => response.json())
                .then(json => {
                    setAlerta({ status: json.status, message: json.message });
                    setObjeto(json.objeto);
                    if (!editar) {
                        setEditar(true);
                    }
                });
        } catch (err) {
            console.error(err.message);
        }
        recuperaAluno();
    }


    const handleChange = (e) => {
        setObjeto({ ...objeto, [e.target.name]: e.target.value });
    };

    const remover = async objeto => {
        if (window.confirm('Deseja remover este objeto?')) {
            try {
                await fetch(`${process.env.REACT_APP_ENDERECO_API}/alunos/${objeto.id}`,
                    { method: "DELETE" })
                    .then(response => response.json())
                    .then(json =>
                        setAlerta({ status: json.status, message: json.message })
                    );
    
                recuperaAluno();
    
            } catch (err) {
                console.log('Erro: ' + err);
                setAlerta({ status: "error", message: "Erro ao remover aluno." });
            }
        }
    };
    

    const recuperaAluno = async () => {
        const r = await fetch(`${process.env.REACT_APP_ENDERECO_API}/alunos`);
        const data = await r.json();
        setListaObjeto(data);
    };

    useEffect(() => {
        recuperaAluno();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Aluno</h1>

            {listaObjeto.length === 0 && <h1>Nenhum aluno</h1>}

            {listaObjeto.length > 0 && (
                <div className="table-responsive">
                    <button className="btn btn-primary mb-2" data-bs-toggle="modal"
                        data-bs-target="#modalEdicao" onClick={novoAluno}>
                        Novo Aluno
                    </button>
                    <Alerta alerta={alerta} />
                    <table className="table">
                        <thead>
                            <tr>
                                <th style={{ textAlign: "center" }}>Ações</th>
                                <th>id</th>
                                <th>Nome</th>
                                <th>Data de Nascimento</th>
                                <th>Email</th>
                                <th>Sexo</th>
                            </tr>
                        </thead>
                        <tbody>
                            {listaObjeto.map((objeto) => (
                                <tr key={objeto.id}>
                                    <td align="center">
                                        <button
                                            className="btn btn-info me-2"
                                            data-bs-toggle="modal"
                                            data-bs-target="#modalEdicao"
                                            onClick={() => editarAluno(objeto.id)}
                                            
                                        >
                                            <i className="bi bi-pencil-square"></i>
                                        </button>

                                        <button
                                            className="btn btn-danger"
                                            onClick={() => remover(objeto)}
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    </td>

                                    <td>{objeto.id}</td>
                                    <td>{objeto.nome}</td>
                                    <td>{objeto.data_nascimento}</td>
                                    <td>{objeto.email}</td>
                                    <td>{objeto.sexo}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                   
                    <div className="modal fade" id="modalEdicao" tabIndex="-1">
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <form onSubmit={acaoCadastrar}>
                                    <div className="modal-header">
                                        <h5 className="modal-title">
                                            {editar ? "Editar Aluno" : "Novo Aluno"}
                                        </h5>
                                        <button
                                            type="button"
                                            className="btn-close"
                                            data-bs-dismiss="modal"
                                        ></button>
                                    </div>

                                    <div className="modal-body">
                                        <div className="form-group mb-2">
                                            <label>ID</label>
                                            <input
                                                type="text"
                                                readOnly
                                                className="form-control"
                                                name="id"
                                                value={objeto.id}
                                            />
                                        </div>

                                        <div className="form-group mb-2">
                                            <label>Nome</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="nome"
                                                value={objeto.nome}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="form-group mb-2">
                                            <label>Data de Nascimento</label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                name="data_nascimento"
                                                value={objeto.data_nascimento}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="form-group mb-2">
                                            <label>Email</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                name="email"
                                                value={objeto.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="form-group mb-2">
                                            <label>Sexo (M/F)</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="sexo"
                                                value={objeto.sexo}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="modal-footer">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            data-bs-dismiss="modal"
                                        >
                                            Fechar
                                        </button>
                                        <button type="submit" className="btn btn-success">
                                            Salvar
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Aluno;
