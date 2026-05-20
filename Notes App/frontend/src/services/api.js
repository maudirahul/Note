const API_URL = "http://localhost:5000/api/notes";

//helper function for handle responses and handle error globally
const handleResponses = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "something went wrong");
  }
  return data;
};

//get notes
export const getNotes = async (searchQuery = "") => {
  const response = await fetch(
    `${API_URL}?search=${encodeURIComponent(searchQuery)}`,
  );
  return handleResponses(response);
};

//create notes
export const createNotes = async (noteData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(noteData),
  });
  return handleResponses(response);
};

//update notes
export const updateNotes = async (id, noteData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(noteData),
  });
  return handleResponses(response)
};

//delete notes
export const deleteNotes = async(id)=>{
    const response = await fetch(`${API_URL}/${id}`,{
        method:"DELETE"
    });
    return handleResponses(response)
}
