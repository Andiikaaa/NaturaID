function WisataCard({ item, horizontal }) {

  // Fungsi ketika card ditekan
  // Menampilkan nama destinasi di console
  const handleClick = () => {
    console.log("Dipilih:", item.nama);
  };

  // MODE HORIZONTAL (untuk slider atas)
  if (horizontal) {
    return (
      <TouchableOpacity style={styles.cardHorizontal} onPress={handleClick}>
        
        {/* Gambar destinasi */}
        <Image 
          source={{ uri: item.gambar }} 
          style={styles.imageHorizontal} 
        />

        {/* Nama destinasi */}
        <Text style={styles.titleSmall}>{item.nama}</Text>

      </TouchableOpacity>
    );
  }

  // MODE VERTICAL (untuk list utama)
  return (
    <TouchableOpacity style={styles.card} onPress={handleClick}>

      {/* Gambar */}
      <Image 
        source={{ uri: item.gambar }} 
        style={styles.image} 
      />

      {/* Informasi */}
      <View style={styles.content}>
        <Text style={styles.title}>{item.nama}</Text>
        <Text style={styles.location}>{item.lokasi}</Text>
      </View>

    </TouchableOpacity>
  );
}