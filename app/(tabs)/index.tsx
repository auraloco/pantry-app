import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

function IngredientChip({ label }: { label: string }) {
  return (
    <View style={chipStyles.chip}>
      <Text style={chipStyles.text}>{label}</Text>
      <Text style={chipStyles.remove}>x</Text>
    </View>
  );
}

const chipStyles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1E7F9C",

    paddingVertical: 10,
    paddingHorizontal: 20,

    borderRadius: 22,
    minHeight: 60,

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  text: {
    color: "#f3e5ce",
    fontSize: 16,
    fontFamily: "ComingSoon_400Regular",
  },

  remove: {
    color: "#f3e5ce",
    fontSize: 18,
    opacity: 0.8,
    marginLeft: 12,
  },
});

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      {/* Blue background */}
      <Image
        source={require("../../assets/images/Background.png")}
        style={styles.blueBackground}
        resizeMode="cover"
      />

      {/*Top Icons*/}
      <View style={styles.topBar}>
        <TouchableOpacity>
          <Image
            source={require("../../assets/images/Liked.png")}
            style={styles.topIcon}
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image
            source={require("../../assets/images/User.png")}
            style={styles.topIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Notebook container */}
      <ImageBackground
        source={require("../../assets/images/Notebook.png")}
        style={styles.notebook}
        resizeMode="stretch"
      >
        <Text style={styles.title}>What’s in your pantry?</Text>

        {/* Ingredient chips */}
        <View style={styles.chipsContainer}>
          <IngredientChip label="Spinach" />
          <IngredientChip label="Tomatoes" />
          <IngredientChip label="Shrimp" />
        </View>
      </ImageBackground>
      {/* Floating blueberry button */}
      <TouchableOpacity style={styles.floatingButton}>
        <Image
          source={require("../../assets/images/Pantry-logo.png")}
          style={styles.blueberry}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#1E7F9C",
  },

  blueBackground: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  topBar: {
    position: "absolute",
    top: 60,
    right: 20,
    flexDirection: "row",
    gap: 16,
    zIndex: 10,
  },

  topIcon: {
    width: 45,
    height: 45,
    resizeMode: "contain",
  },

  notebook: {
    marginTop: 250,
    flex: 1,
    padding: 50,
    justifyContent: "flex-start",

    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,

    overflow: "hidden",
  },

  title: {
    fontSize: 22,
    color: "#145B70",
    fontFamily: "ComingSoon_400Regular",
    marginBottom: 20,
    textAlign: "center",
  },

  chipsContainer: {
    gap: 10,
  },

  floatingButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },

  blueberry: {
    width: 65,
    height: 65,
    resizeMode: "contain",
  },
});
