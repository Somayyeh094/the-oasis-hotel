import supabase, { supabaseUrl } from "./supabase";

export async function login({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw new Error(error.message);
  return data;
}

export async function getCurrentUser() {
  const { data: session } = await supabase.auth.getSession();
  if (!session.session) return null;

  const { data, error } = await supabase.auth.getUser();
  if (error) throw new Error(error.message);
  return data?.user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();

  if (error) throw new Error(error.message);
}

export async function signup({ email, password, fullName }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
    },
  });
  if (error) throw new Error(error.message);
  return data;
}

export async function updateUser({ password, fullName, avatar }) {
  //Update fullName or password
  let updateField;
  if (password) updateField = { password };
  if (fullName) updateField = { data: { fullName } };

  const { data, error: errorUserData } =
    await supabase.auth.updateUser(updateField);
  if (errorUserData) throw new Error(errorUserData.message);
  if (!avatar) return data;
  //Upload avatar
  const fileName = `avatar-${data.user.id}-${Math.random()}`;
  const { error: errorAvatar } = await supabase.storage
    .from("avatars")
    .upload(fileName, avatar);

  //https://aboedkqkzgbnbqqcddkf.supabase.co/storage/v1/object/public/avatars/IMG_20230321_113338.jpg
  if (errorAvatar) throw new Error(errorAvatar.message);
  const { data: updateData, error: errorUpdate } =
    await supabase.auth.updateUser({
      data: {
        avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`,
      },
    });
  if (errorUpdate) throw new Error(errorUpdate.message);
  return updateData;
}
