const API_URL = "https://crudcrud.com/api/94da20a0500340d0a9995de20ff4ac32/clientes";

const clienteForm = document.getElementById("clienteForm");
const clientesList = document.getElementById("clientesList");

// Listar clientes
async function listarClientes() {
  clientesList.innerHTML = "";
  const res = await fetch(API_URL);
  const clientes = await res.json();

  clientes.forEach(cliente => {
    const li = document.createElement("li");
    li.textContent = `${cliente.nome} - ${cliente.email}`;

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.onclick = () => excluirCliente(cliente._id);

    li.appendChild(btnExcluir);
    clientesList.appendChild(li);
  });
}

// Cadastrar cliente
clienteForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email })
  });

  clienteForm.reset();
  listarClientes();
});

// Excluir cliente
async function excluirCliente(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  listarClientes();
}

// Inicializar lista
listarClientes();
