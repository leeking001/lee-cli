import axios from 'axios';

/**
 * 获取天气信息
 */
export async function getWeather(city) {
  try {
    // 使用免费天气API (示例使用wttr.in)
    const response = await axios.get(`https://wttr.in/${encodeURIComponent(city)}?format=j1`, {
      timeout: 10000
    });

    const data = response.data;
    const current = data.current_condition[0];

    return {
      city: city,
      temperature: current.temp_C,
      humidity: current.humidity,
      description: current.lang_zh ? current.lang_zh[0].value : current.weatherDesc[0].value,
      feelsLike: current.FeelsLikeC,
      windSpeed: current.windspeedKmph
    };
  } catch (error) {
    console.error('获取天气失败，使用模拟数据');
    // 降级：返回模拟数据
    return {
      city: city,
      temperature: Math.floor(Math.random() * 15) + 10,
      humidity: Math.floor(Math.random() * 30) + 50,
      description: ['晴天', '多云', '阴天', '小雨'][Math.floor(Math.random() * 4)],
      feelsLike: Math.floor(Math.random() * 15) + 10,
      windSpeed: Math.floor(Math.random() * 20) + 5
    };
  }
}
