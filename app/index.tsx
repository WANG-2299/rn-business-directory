import Colors from "@/services/Colors";
import { useNavigation } from "expo-router";
import { useEffect } from "react";
import { Text, Image, StyleSheet, View } from "react-native";

export default function Index() {
  const navigation = useNavigation();
  useEffect(()=>{
    navigation.setOptions({
      headerShown: false
    });
  }, []);
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/welcome.png')} style={styles.image}/>
      <Text style={styles.heading}>Welcome to</Text>
      <Text style={styles.heading}>Business Directory</Text>

      <View style={styles.textCon}>
        <Text style={styles.text}>Discover thousands of local business all in one place</Text>
        <View style={[styles.button, {flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}]}>
          <Image source={require('../assets/images/google.png')} style={styles.icon}/>
          <Text style={styles.btntext}>Sign In With Google</Text>
        </View>
        <View style={[styles.button, {backgroundColor: Colors.PRIMARY, borderColor:Colors.PRIMARY}]}>
          <Text style={[styles.btntext, {color: Colors.WHITE}]}>Skip</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.PRIMARY,
    height: '100%',
  },
  image: {
    height: 100,
    width: "100%",
    marginTop: 130,
    marginBottom: 25,
    alignSelf: 'center',
  },
  heading: {
    fontFamily: 'appFontBold',
    fontSize: 30,
    color: Colors.WHITE,
    textAlign: 'center',
  },
  textCon: {
    padding: 20,
    backgroundColor: Colors.WHITE,
    margin: 20,
    borderRadius: 20
  },
  text: {
    fontFamily: 'appFont',
    fontSize: 20,
    textAlign: 'center',
  },
  button: {
    borderWidth: 1,
    borderRadius: 99,
    padding: 15,
    marginTop: 15,
  },
  btntext: {
    fontFamily: 'appFont',
    fontSize: 18,
    textAlign: 'center',
  },
  icon: {
    height: 20,
    width: 20,
    marginRight:10,
  },
});
