import { Client, Databases, Query, ID } from "appwrite";



const client = new Client()
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

const database = new Databases(client);


const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = import.meta.env.VITE_APPWRITE_TABLE_ID;


export const updateSearchCount = async (searchTerm, movie) => {
  try {
    const result = await database.listDocuments(
      DATABASE_ID,
      TABLE_ID,
      [
        Query.equal("searchTerm", searchTerm),
        Query.limit(1)
      ]
    );

    
    if (result.documents.length > 0) {
      const doc = result.documents[0];

      await database.updateDocument(
        DATABASE_ID,
        TABLE_ID,
        doc.$id,
        {
          count: doc.count + 1
        }
      );
    }
    
    else {
      await database.createDocument(
        DATABASE_ID,
        TABLE_ID,
        ID.unique(),
        {
          searchTerm,
          count: 1,
          movie_id: movie.id,
          poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        }
      );
    }
  } catch (error) {
    console.error("updateSearchCount failed:", error);
  }
};



export const getTrendingMovies = async () => {
  try {
    const result = await database.listDocuments(
      DATABASE_ID,
      TABLE_ID,
      [
        Query.orderDesc("count"),
        Query.limit(5)
      ]
    );

    return result.documents;
  } catch (error) {
    console.error("getTrendingMovies failed:", error);
    return [];
  }
};
