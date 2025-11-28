// Import React
import { useState, useCallback } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Trash, SquarePlay, RefreshCcw, Sprout } from 'lucide-react-native';

// Import Libraries
import YoutubePlayer from "react-native-youtube-iframe";

export default function Orientations() {
    const disposal = [
        "Separe os resíduos em orgânicos (restos de alimentos) e recicláveis (papel, plástico, vidro e metal).",
        "Pilhas, baterias, lâmpadas fluorescentes e medicamentos vencidos devem ser entregues em pontos de coleta específicos, pois contêm substâncias tóxicas."
    ];

    const videos = [
        "gl0vNEtT-zU",
        "FqaZlivP3uo"
    ];

    const [playing, setPlaying] = useState(false);

    const onStateChange = useCallback((state) => {
        if (state === "ended") {
            setPlaying(false);
        }
    }, []);

    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Orientações Ecológicas</Text>

            <View style={styles.sectionContent}>
                <View style={styles.infoBox}>
                    <Text style={styles.infoBoxText}>O cuidado com os resíduos que produzimos diariamente é essencial para preservar o meio ambiente e garantir qualidade de vida para as futuras gerações. Para isso, é importante adotar práticas conscientes de descarte correto, reciclagem e reaproveitamento.</Text>
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><Trash size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Descarte correto</Text></View>

                    <View style={styles.infoBoxContent}>
                        <View style={styles.infoBoxList}>
                            {disposal.map((item, index) => (
                                <Text key={index} style={styles.infoBoxText}>• {item}</Text>
                            ))}
                        </View>

                        <View style={[styles.infoBoxContent, styles.specialBoxContent]}>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>Atenção:</Text> Vidro quebrado ou objetos cortantes não devem ser descartados soltos, para evitar que machuquem os coletores de vidro. Por isso:</Text>

                            <Text style={styles.infoBoxText}>Enrole o vidro quebrado em jornal, papelão, tecido ou saco de papel para evitar que furem o recipiente e coloque este embalado dentro de uma caixa de papelão resistente. Ou coloque o material embalado dentro de uma caixa de papelão resistente, uma caixa de leite ou uma garrafa PET.</Text>
                            <Text style={styles.infoBoxText}>No caso da caixa de leite e da garrafa corte ao meio ou mais na parte superior, insira os cacos de vidro quebrado, utilize a parte superior da garrafa para tampar o recipiente com o auxílio de fita adesiva para não abrir e coloque em um saco mais resistente como o saco de papel, que é o mesmo saco do pão, ou em uma caixa de papelão.</Text>

                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>Identifique o pacote:</Text> Escreva de forma clara e visível na embalagem "Cuidado: Vidro Quebrado", "Perfurante" ou "Material Cortante". Pode escrever em uma fita crepe e pregar no pacote.</Text>
                        </View>

                    </View>
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><SquarePlay size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Vídeos explicativos</Text></View>

                    <View style={styles.infoBoxContent}>
                        <View style={styles.infoBoxVideo}>
                            {videos.map((videoId, index) => (
                                <View style={styles.videoContainer} key={index}>
                                    <YoutubePlayer
                                        videoId={videoId}
                                        play={playing}
                                        onChangeState={onStateChange}
                                        style={{ paddingBottom: 16 }}
                                        height={'100%'}
                                    />
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><RefreshCcw size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Reciclagem</Text></View>

                    <View style={styles.infoBoxContent}>
                        <View style={styles.infoBoxList}>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>• Plásticos:</Text> garrafas PET, embalagens de produtos de limpeza e sacolas podem ser reciclados.</Text>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>• Vidros:</Text> garrafas e potes limpos; não misture com cerâmica ou espelhos.</Text>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>• Papéis:</Text> jornais, revistas e caixas de papelão; evite papéis engordurados ou molhados.</Text>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>• Metais:</Text> latas de alumínio e aço, tampas e utensílios metálicos.</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.infoBox}>
                    <View style={styles.infoBoxTitleContainer}><Sprout size={24} color="#006432" /><Text style={styles.infoBoxTitle}>Reaproveitamento</Text></View>

                    <View style={styles.infoBoxContent}>
                        <View style={styles.infoBoxList}>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>• Compostagem:</Text> restos de frutas, verduras e cascas podem virar adubo orgânico para hortas e jardins.</Text>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>• Reuso criativo:</Text> potes de vidro podem virar porta-temperos, caixas de papelão podem ser organizadores, garrafas PET podem se transformar em vasos.</Text>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>• Doação:</Text> roupas, móveis e eletrônicos em bom estado podem ser doados, prolongando sua vida útil.</Text>
                            <Text style={styles.infoBoxText}><Text style={{ fontWeight: 'bold' }}>• Artesanato sustentável:</Text> transformar resíduos em peças decorativas ou utilitárias, incentivando a economia circular.</Text>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    section: {
        gap: 32,
        paddingVertical: 32,
        paddingHorizontal: 16,
    },

    sectionTitle: {
        color: '#006432',
        fontWeight: 'bold',
        fontSize: 20,
        textAlign: 'center',
        lineHeight: 22,
    },

    sectionContent: {
        gap: 48,
    },

    infoBox: {
        gap: 24,
    },

    infoBoxTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },

    infoBoxTitle: {
        fontWeight: 'bold',
        fontSize: 18,
    },

    infoBoxContent: {
        gap: 16,
    },

    infoBoxText: {
        fontSize: 16,
        textAlign: 'justify',
        lineHeight: 22,
    },

    infoBoxList: {
        gap: 8,
    },

    infoBoxVideo: {
        gap: 16,
    },

    videoContainer: {
        backgroundColor: 'red',
        height: 192,
        width: '100%',
        borderRadius: 12,
        overflow: 'hidden',
    },

    specialBoxContent: {
        backgroundColor: '#C8FFE1',
        padding: 16,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: '#006432',
    },
});