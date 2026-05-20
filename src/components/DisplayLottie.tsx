import { useLottie } from 'lottie-react';

type Props = {
  animationData: object;
};

const DisplayLottie = ({ animationData }: Props) => {
  const { View } = useLottie({ animationData, loop: true, autoplay: true });
  return <div>{View}</div>;
};

export default DisplayLottie;
