import { View, Text } from 'react-native';

interface IProfile {
  name: string;
  age: number;
}

const Profile = ({ name, age }: IProfile) => {
  return (
    <View style={{ marginTop: 30 }}>
      <Text>Halo namaku {name},</Text>
      <Text>dan umurku {age} tahun</Text>
    </View>
  );
};

export default Profile;