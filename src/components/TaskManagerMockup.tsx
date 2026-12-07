import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Plus,
  ArrowUpDown,
  Trash2,
  AlertCircle,
  Maximize2,
} from 'lucide-react';

type Priority = 'High' | 'Medium' | 'Low';

interface TaskItem {
  id: string;
  title: string;
  priority: Priority;
  completed: boolean;
}

const PRIORITY_WEIGHT: Record<Priority, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
};

const INITIAL_TASKS: TaskItem[] = [
  {
    id: 't1',
    title: 'Implement REST API authentication middleware',
    priority: 'High',
    completed: false,
  },
  {
    id: 't2',
    title: 'Practice dynamic programming problem set',
    priority: 'High',
    completed: true,
  },
  {
    id: 't3',
    title: 'Refine responsive breakpoints for mobile grid',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 't4',
    title: 'Update repository documentation notes',
    priority: 'Low',
    completed: false,
  },
];

interface TaskManagerMockupProps {
  onExpand?: () => void;
  isModal?: boolean;
}

export function TaskManagerMockup({
  onExpand,
  isModal = false,
}: TaskManagerMockupProps) {
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium');
  const [error, setError] = useState<string | null>(null);
  const [sortByPriority, setSortByPriority] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'done'>('all');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = title.trim();
    if (!cleaned) {
      setError('Please enter a task title before adding.');
      return;
    }
    if (cleaned.length < 3) {
      setError('Task title must be at least 3 characters.');
      return;
    }

    setError(null);
    setTasks((prev) => [
      {
        id: `task-${Date.now()}`,
        title: cleaned,
        priority,
        completed: false,
      },
      ...prev,
    ]);
    setTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const visibleTasks = tasks
    .filter((task) => {
      if (statusFilter === 'active') return !task.completed;
      if (statusFilter === 'done') return task.completed;
      return true;
    })
    .slice()
    .sort((a, b) => {
      if (!sortByPriority) return 0;
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
    });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="flex flex-col w-full rounded-2xl border border-white/[0.1] bg-[#101017] overflow-hidden">
      {/* Window bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#161620] border-b border-white/[0.07]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-white/[0.16]" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/[0.09]" />
          </div>
          <span className="text-[11px] font-mono text-[#9E9CAE]">
            Task Manager
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono text-[#6E6C7D] tabular-nums">
            {completedCount}/{tasks.length} completed
          </span>
          {!isModal && onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label="Expand Task Manager interactive preview"
              className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#9E9CAE] hover:text-[#F5F3F7] hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* App surface */}
      <div className="p-4 sm:p-5 space-y-4 bg-[#0D0D14]">
        {/* Add task form with validation */}
        <form onSubmit={handleSubmit} noValidate className="space-y-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Add a new task..."
              aria-label="New task title"
              aria-invalid={error ? 'true' : 'false'}
              className={`flex-1 min-w-0 px-3 py-2 text-xs rounded-lg bg-[#151520] border text-[#F5F3F7] placeholder:text-[#6E6C7D] focus:outline-none transition-colors ${
                error
                  ? 'border-[#F472B6]/70 focus:border-[#F472B6]'
                  : 'border-white/[0.08] focus:border-[#C4B5FD]/55'
              }`}
            />

            <div className="flex items-center gap-2 shrink-0">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                aria-label="Task priority"
                className="px-2.5 py-2 text-xs rounded-lg bg-[#151520] border border-white/[0.08] text-[#D6D3E0] focus:outline-none focus:border-[#C4B5FD]/55 cursor-pointer"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-[#F5F3F7] text-[#0B0B0F] hover:bg-[#C4B5FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="flex items-center gap-1.5 text-[11px] text-[#F9A8D4]"
            >
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{error}</span>
            </p>
          )}
        </form>

        {/* Filter & priority sort bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
          <div className="flex items-center gap-1">
            {(['all', 'active', 'done'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md capitalize transition-colors cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[#C4B5FD]/18 text-[#DDD6FE]'
                    : 'text-[#9E9CAE] hover:text-[#F5F3F7]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSortByPriority((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
              sortByPriority
                ? 'text-[#C4B5FD] bg-white/[0.04]'
                : 'text-[#9E9CAE] hover:text-[#F5F3F7]'
            }`}
          >
            <ArrowUpDown className="w-3 h-3" />
            <span>{sortByPriority ? 'Sorted by priority' : 'Manual order'}</span>
          </button>
        </div>

        {/* Task list */}
        <ul className="divide-y divide-white/[0.06] min-h-[176px]">
          <AnimatePresence initial={false}>
            {visibleTasks.length === 0 ? (
              <motion.li
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-10 text-center text-xs text-[#6E6C7D]"
              >
                No tasks in this view.
              </motion.li>
            ) : (
              visibleTasks.map((task) => (
                <motion.li
                  key={task.id}
                  layout
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2 }}
                  className="group/task py-3 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <span
                      className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                        task.completed
                          ? 'bg-[#C4B5FD] border-[#C4B5FD] text-[#0B0B0F]'
                          : 'border-white/[0.22] group-hover/task:border-[#C4B5FD]/60'
                      }`}
                    >
                      {task.completed && <Check className="w-2.5 h-2.5" strokeWidth={2.5} />}
                    </span>
                    <span
                      className={`text-xs sm:text-[13px] truncate transition-colors ${
                        task.completed
                          ? 'line-through text-[#6E6C7D]'
                          : 'text-[#F5F3F7]'
                      }`}
                    >
                      {task.title}
                    </span>
                  </button>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`font-mono text-[10px] ${
                        task.priority === 'High'
                          ? 'text-[#F9A8D4]'
                          : task.priority === 'Medium'
                            ? 'text-[#C4B5FD]'
                            : 'text-[#9E9CAE]'
                      }`}
                    >
                      {task.priority}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeTask(task.id)}
                      aria-label={`Delete task ${task.title}`}
                      className="text-[#6E6C7D] hover:text-[#F5F3F7] opacity-60 sm:opacity-0 sm:group-hover/task:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.li>
              ))
            )}
          </AnimatePresence>
        </ul>
      </div>

      {/* Subtle footer caption */}
      <div className="px-4 sm:px-5 py-2 bg-[#13131B] border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#6E6C7D]">
        <span>Interactive preview · Try form validation &amp; sorting</span>
      </div>
    </div>
  );
}
