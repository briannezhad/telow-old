type AbbreviateNumberProps = {
  value: number;
};

const AbbreviateNumber = ({ value }: AbbreviateNumberProps) => {
  function formatNumberWithSuffix(number: number) {
    if (number >= 1000000) {
      return `${(number / 1000000).toFixed(1)}M`;
    }
    if (number >= 1000) {
      return `${(number / 1000).toFixed(1)}K`;
    }
    return number.toFixed(0).toString();
  }

  return <>{formatNumberWithSuffix(value)}</>;
};

export default AbbreviateNumber;
