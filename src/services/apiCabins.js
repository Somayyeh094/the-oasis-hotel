import supabase, { supabaseUrl } from "./supabase";
//Fetch cabins data
export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");

  if (error) throw new Error("Cabins could not be loaded");
  return data;
}
//Delete caabin
export async function deleteCabin(id) {
  const { error } = await supabase.from("cabins").delete().eq("id", id);
  if (error) throw new Error("Cabin could not be deleted");
}

//Create or Update cabin data
export async function createUpdateCabin(newCabin, id) {
  //Check for imagePath or create one
  const hasImagePath = newCabin.image?.startsWith?.(supabaseUrl);
  const fileName = `${Math.random()}-${newCabin.image.name}`.replaceAll(
    "/",
    "",
  );

  const imagePath = hasImagePath
    ? newCabin.image
    : `${supabaseUrl}/storage/v1/object/public/cabin-images/${fileName}`;

  //Create/upadate cabin
  let query = supabase.from("cabins");

  //a)create one
  if (!id) query = query.insert([{ ...newCabin, image: imagePath }]);
  //b)update one
  if (id) query = query.update({ ...newCabin, image: imagePath }).eq("id", id);

  const { error, data } = await query.select().single();
  if (error) throw new Error("Cabin could not be created");

  if (hasImagePath) return data;

  //Upload image
  const { error: imageError } = await supabase.storage
    .from("cabin-images")
    .upload(fileName, newCabin.image);
  // Delete the cabin IF there was an error uplaoding image
  if (imageError) {
    await supabase.from("cabins").delete().eq("id", newCabin.id);
    throw new Error(
      "Cabin image could not be uploaded and the cabin was not created",
    );
  }

  return data;
}
