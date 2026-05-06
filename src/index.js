import axios from 'axios';

export default function addTaskForm() {
  // ===== ЗАДАЧА 1: Добавление формы =====
  const container = document.querySelector('.container');
  const h2 = container.querySelector('h2');
  
  const form = document.createElement('form');
  form.innerHTML = `
    <div class="mb-3">
        <label for="task" class="form-label">Задача</label>
        <input autocomplete="off" type="text" name="task" class="form-control" id="task" placeholder="Введите задачу">
    </div>
    <div class="mb-3">
        <label for="deadline" class="form-label">Крайний срок</label>
        <input autocomplete="off" type="text" name="deadline" class="form-control" id="deadline" placeholder="Введите дату и время">
    </div>
    <button type="submit" class="btn btn-primary" id="submit-btn">Добавить задачу</button>
  `;
  
  // Вставляем форму сразу после h2
  h2.insertAdjacentElement('afterend', form);
  
  const taskInput = form.querySelector('#task');
  const deadlineInput = form.querySelector('#deadline');
  const submitBtn = form.querySelector('#submit-btn');
  
  // ===== Валидация =====
  const validateTask = (value) => /^[A-ZА-ЯЁ]/.test(value);
  const validateDeadline = (value) => /^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}$/.test(value);
  
  // ===== ЗАДАЧА 3: Визуальные эффекты инпутов =====
  const updateInputState = (input, isValid) => {
    input.classList.remove('input-valid', 'input-invalid');
    // Добавляем классы только если поле заполнено
    if (input.value.trim()) {
      input.classList.add(isValid ? 'input-valid' : 'input-invalid');
    }
  };
  
  // ===== ЗАДАЧА 4: Анимация кнопки =====
  const updateButtonState = (isTaskValid, isDeadlineValid) => {
    if (isTaskValid && isDeadlineValid) {
      submitBtn.classList.add('bounce-animation');
    } else {
      submitBtn.classList.remove('bounce-animation');
    }
  };
  
  // ===== ЗАДАЧА 2: Обработка отправки формы =====
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const taskValue = taskInput.value;
    const deadlineValue = deadlineInput.value;
    
    // Валидируем поля
    const isTaskValid = validateTask(taskValue);
    const isDeadlineValid = validateDeadline(deadlineValue);
    
    // Применяем визуальные состояния к инпутам (Задача 3)
    updateInputState(taskInput, isTaskValid);
    updateInputState(deadlineInput, isDeadlineValid);
    
    // Применяем состояние к кнопке (Задача 4)
    updateButtonState(isTaskValid, isDeadlineValid);
    
    // Отправляем запрос только если все поля валидны
    if (isTaskValid && isDeadlineValid) {
      try {
        await axios.post('/tasks', {
          task: taskValue,
          deadline: deadlineValue
        });
        
        // Показываем модальное окно
        const modal = document.getElementById('successModal');
        const backdrop = document.getElementById('modalBackdrop');
        
        modal.style.display = 'block';
        modal.classList.add('show');
        backdrop.style.display = 'block';
        
        // Автоматически скрываем через 3 секунды
        setTimeout(() => {
          modal.style.display = 'none';
          modal.classList.remove('show');
          backdrop.style.display = 'none';
        }, 3000);
        
        // Очищаем форму и сбрасываем состояния
        form.reset();
        taskInput.classList.remove('input-valid', 'input-invalid');
        deadlineInput.classList.remove('input-valid', 'input-invalid');
        submitBtn.classList.remove('bounce-animation');
        
      } catch (error) {
        console.error('Ошибка при отправке задачи:', error);
      }
    }
  });
}


