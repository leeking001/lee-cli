import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

/**
 * 获取日历事件
 */
export async function getCalendarEvents(days = 3) {
  try {
    // 尝试使用lark-cli获取日历
    const { stdout } = await execAsync(`lark-cli calendar +agenda`, { timeout: 5000 });
    const result = JSON.parse(stdout);

    if (result.ok && result.data) {
      return result.data.map(event => ({
        date: new Date(event.start_time.timestamp).toLocaleDateString('zh-CN'),
        time: new Date(event.start_time.timestamp).toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit'
        }),
        title: event.summary,
        description: event.description || ''
      }));
    }
  } catch (error) {
    console.log('使用模拟日历数据');
  }

  // 降级：返回模拟数据
  const today = new Date();
  const mockEvents = [];

  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);

    if (i === 0) {
      mockEvents.push({
        date: date.toLocaleDateString('zh-CN'),
        time: '10:00',
        title: '团队周会',
        description: '讨论本周工作进展'
      });
      mockEvents.push({
        date: date.toLocaleDateString('zh-CN'),
        time: '15:00',
        title: '代码评审',
        description: '评审lee-cli项目代码'
      });
    } else if (i === 1) {
      mockEvents.push({
        date: date.toLocaleDateString('zh-CN'),
        time: '14:00',
        title: '技术分享',
        description: 'AI Agent开发实践'
      });
    } else {
      mockEvents.push({
        date: date.toLocaleDateString('zh-CN'),
        time: '09:00',
        title: '项目复盘',
        description: '回顾本周项目进展'
      });
    }
  }

  return mockEvents;
}
