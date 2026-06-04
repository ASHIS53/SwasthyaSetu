import React from 'react';
import { View, Text, Button } from 'react-native';
import { useLogoutMutation } from '../../features/auth/hooks/useAuth';

export default function DoctorLayout() {
  const { mutate: logout } = useLogoutMutation();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Doctor Dashboard</Text>
      <Button title="Logout" onPress={() => logout()} />
    </View>
  );
}
