import { Client, Databases, ID, Query } from "appwrite";

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const TABLE_ID = "metrics";
const client = new Client();

client
  .setEndpoint("https://sgp.cloud.appwrite.io/v1")
  .setProject(PROJECT_ID);

const databases = new Databases(client);
console.log(databases);
console.log(Object.getOwnPropertyNames(Object.getPrototypeOf(databases)));

export const updateSearchCount = async (searchTerm, movie) => {
//   const url = `https://cloud.appwrite.io/v1/databases/${DATABASE_ID}/collections/searches/documents/${searchTerm}`;
//   const headers = {
//     'X-Appwrite-Project': PROJECT_ID,
//     'Content-Type': 'application/json',
    console.log(PROJECT_ID, DATABASE_ID);
    try{
        // const result = await databases.listDocuments(DATABASE_ID, 'metrics', [Query.equal('searchTerm', searchTerm)]);
        // const result = await databases.listRows(
        //     DATABASE_ID,
        //     TABLE_ID,
        //     [
        //         Query.equal("searchTerm", searchTerm)
        //     ]
        // );
        const result = await databases.listDocuments(
        DATABASE_ID,
        TABLE_ID,
        [Query.equal("searchTerm", searchTerm)]
        );
        if(result.documents.length > 0) {
            const doc = result.documents[0];

            // await databases.updateDocument(DATABASE_ID, doc.$id, { count: doc.count + 1 });
            // await databases.updateRow(
            //     DATABASE_ID,
            //     TABLE_ID,
            //     doc.$id,
            //     {
            //         count: doc.count + 1
            //     }
            // );
            await databases.updateDocument(
                DATABASE_ID,
                TABLE_ID,
                doc.$id,
                {
                count: doc.count + 1
                }
            );
        } else {
            // await databases.createDocument(DATABASE_ID, ID.unique(), { searchTerm, count: 1, movie_id: movie.id, poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            //  });
            // await databases.createRow(
            //     DATABASE_ID,
            //     TABLE_ID,
            //     ID.unique(),
            //     {
            //         searchTerm,
            //         count: 1,
            //         movie_id: movie.id,
            //         poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            //     }
            // );
            await databases.createDocument(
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
        console.error('Error updating search count:', error);
    }
  };
  
  export const getTrendingMovies = async () => {
    try {
        const result = await databases.listDocuments(
            DATABASE_ID,
            TABLE_ID,
            [Query.orderDesc("count"), Query.limit(5)]
        );
        return result.documents;
    } catch (error) {
        console.error('Error fetching trending movies:', error);
    }
  }      