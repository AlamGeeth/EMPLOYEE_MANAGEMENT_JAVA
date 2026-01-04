package com.ems;

import org.modelmapper.ModelMapper;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class EMSApplication {

	@Bean
	public ModelMapper modelMapper() {
		return new ModelMapper();
	}

	@Bean
	public org.springframework.boot.CommandLineRunner commandLineRunner(
			com.ems.repository.DepartmentRepository departmentRepository) {
		return args -> {
			if (departmentRepository.count() == 0) {
				departmentRepository.save(new com.ems.model.Department(null, "R&D"));
				departmentRepository.save(new com.ems.model.Department(null, "Finance"));
				departmentRepository.save(new com.ems.model.Department(null, "HR"));
				departmentRepository.save(new com.ems.model.Department(null, "Sales"));
				departmentRepository.save(new com.ems.model.Department(null, "Marketing"));
				departmentRepository.save(new com.ems.model.Department(null, "Software"));
				departmentRepository.save(new com.ems.model.Department(null, "Hardware"));
				departmentRepository.save(new com.ems.model.Department(null, "IT"));
				System.out.println("Default departments seeded.");
			} else {
				if (!departmentRepository.existsByName("IT")) {
					departmentRepository.save(new com.ems.model.Department(null, "IT"));
					System.out.println("IT department added.");
				}
			}
		};
	}

	public static void main(String[] args) {
		SpringApplication.run(EMSApplication.class, args);
	}

}
