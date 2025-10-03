import { Stack } from "expo-router";
import React from 'react';
import { UserProvider } from '../context/UserContext';

export default function RootLayout() {
  return (
    <UserProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Users" }} />
        <Stack.Screen name="user-details" options={{ title: "User Details" }} />
        <Stack.Screen name="add-user" options={{ title: "Add User" }} />
        <Stack.Screen name="edit-user" options={{ title: "Edit User" }} />
      </Stack>
    </UserProvider>
  );
}
