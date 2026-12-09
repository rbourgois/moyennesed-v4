import { View, Text } from "react-native";

import { formatAverage } from "../../util/Utils";
import { useGlobalAppContext } from "../../util/GlobalAppContext";

// Summary statistics for an average evolution chart.
function CustomEvolutionStats({ listOfValues, color, title }) {
  const { theme } = useGlobalAppContext();

  const studentValues = (listOfValues ?? [])
    .map(item => item?.value)
    .filter(value => value != null && Number.isFinite(Number(value)))
    .map(Number);
  const classValues = (listOfValues ?? [])
    .map(item => item?.classValue)
    .filter(value => value != null && Number.isFinite(Number(value)))
    .map(Number);

  if (!studentValues.length) return null;

  const statistics = [
    { label: "Votre minimum", value: Math.min(...studentValues) },
    { label: "Votre maximum", value: Math.max(...studentValues) },
  ];

  if (classValues.length) {
    statistics.push(
      { label: "Minimum de la classe", value: Math.min(...classValues) },
      { label: "Maximum de la classe", value: Math.max(...classValues) },
    );
  }

  return (
    <View style={{ marginTop: 12, marginBottom: 15 }}>
      <Text style={[theme.fonts.labelLarge, { marginBottom: 8 }]}>
        Repères — {title}
      </Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
        {statistics.map((statistic) => (
          <View
            key={statistic.label}
            style={{
              width: "48%",
              backgroundColor: theme.colors.surface,
              borderWidth: 1,
              borderColor: color,
              borderRadius: 10,
              paddingHorizontal: 12,
              paddingVertical: 9,
              marginBottom: 8,
            }}
          >
            <Text style={[theme.fonts.labelSmall, {
              color: theme.colors.onSurfaceDisabled,
              marginBottom: 3,
            }]}>{statistic.label}</Text>
            <Text style={[theme.fonts.titleMedium, {
              color,
              fontFamily: "Numbers-Regular",
            }]}>{formatAverage(statistic.value)}</Text>
          </View>
        ))}
      </View>
      <Text style={[theme.fonts.labelSmall, { color: theme.colors.onSurfaceDisabled }]}>
        Valeurs calculées à partir de l’historique disponible pour cette période.
      </Text>
    </View>
  );
}

export default CustomEvolutionStats;
