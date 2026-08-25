import { useEffect, useState } from "react";
import CardNote from "../components/CardNote";
import axios from 'axios';
import formatData from "../utils/formatDate.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const apiURL = import.meta.env.VITE_API_URL;

const HomePage = () => {
  const [ notes, setNotes ] = useState([]);
  const [ loading, setLoading ] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
        try {
          const response = await axios.get(`${apiURL}/api/note`);
          setNotes(response.data)
          setLoading(false);
          console.log(response)
        } catch (error) {
          console.error(error);
        }
      };

      fetchData()
  }, [])

  //Eliminar
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${apiURL}/api/note/${id}`);
      setNotes(notes.filter(note => note._id !== id));
      toast.success("Nota eliminada correctamente", {
        position: "bottom-center",
        autoClose: 3000,
        theme: "colored"
      });
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar la nota");
    }
  };

  //Editar
  const handleEdit = (id) => {
    navigate(`/editNote/${id}`)
  }

  if(loading) return <span>Cargando...</span>

  return (
    <div className="grid grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] gap-4 xl:grid-cols-[repeat(auto-fit,_minmax(350px,_1fr))]">
        {notes.map((note) => (
          <CardNote
          key={note._id}
          title={note.title}
          description={note.description}
          id={note._id}
          date={formatData(note.createdAt)}
          onEdit={handleEdit}
          onDelete={handleDelete}
          />
        ))}
    </div>
  );
};

export default HomePage;